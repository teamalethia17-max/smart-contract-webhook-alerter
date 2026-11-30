import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Smart Contract Webhook receiver.
 *
 * Accepts POST payloads from Alchemy Notify, QuickNode, or custom indexers.
 * Optionally verifies an HMAC signature when WEBHOOK_SECRET is set.
 * Detects simple "settlement" conditions (large transfers) and returns
 * structured alert metadata so the caller (or a downstream worker) can notify.
 */

const SETTLEMENT_THRESHOLD = 1_000_000; // e.g. 1M units of token

interface IncomingEvent {
  event?: string;
  eventName?: string;
  address?: string;
  contractAddress?: string;
  txHash?: string;
  transactionHash?: string;
  blockNumber?: number;
  from?: string;
  to?: string;
  value?: string | number;
  chainId?: number;
  // Alchemy style
  activity?: Array<{
    fromAddress?: string;
    toAddress?: string;
    value?: number;
    asset?: string;
    hash?: string;
  }>;
}

function verifySignature(
  body: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");
  // Support "sha256=..." prefix used by some providers
  const sig = signature.startsWith("sha256=")
    ? signature.slice(7)
    : signature;
  try {
    return crypto.timingSafeEqual(
      Buffer.from(expected),
      Buffer.from(sig)
    );
  } catch {
    return false;
  }
}

function detectSettlement(payload: IncomingEvent): {
  isSettlement: boolean;
  reason?: string;
  value?: number;
} {
  // Flat payload
  if (payload.value != null) {
    const num = typeof payload.value === "string"
      ? parseFloat(payload.value)
      : payload.value;
    if (!isNaN(num) && num >= SETTLEMENT_THRESHOLD) {
      return {
        isSettlement: true,
        reason: "large_transfer",
        value: num,
      };
    }
  }

  // Alchemy activity array
  if (Array.isArray(payload.activity)) {
    for (const act of payload.activity) {
      if (act.value != null && act.value >= SETTLEMENT_THRESHOLD) {
        return {
          isSettlement: true,
          reason: "large_transfer",
          value: act.value,
        };
      }
    }
  }

  // Event name heuristics
  const name = (payload.event || payload.eventName || "").toLowerCase();
  if (
    name.includes("liquidation") ||
    name.includes("settle") ||
    name.includes("redeem")
  ) {
    return { isSettlement: true, reason: "settlement_event" };
  }

  return { isSettlement: false };
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  let payload: IncomingEvent;

  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const secret = process.env.WEBHOOK_SECRET;
  if (secret) {
    const sig =
      req.headers.get("x-webhook-signature") ||
      req.headers.get("x-alchemy-signature") ||
      req.headers.get("x-signature");
    if (!verifySignature(rawBody, sig, secret)) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }
  }

  const settlement = detectSettlement(payload);

  const eventName = payload.event || payload.eventName || "unknown";
  const address =
    payload.address || payload.contractAddress || "unknown";
  const txHash =
    payload.txHash ||
    payload.transactionHash ||
    payload.activity?.[0]?.hash ||
    "unknown";

  // In production you would:
  // 1. Persist the event
  // 2. Match against user-defined alert rules
  // 3. Dispatch to Discord / Slack / email / custom webhook
  // For this demo we return a structured response.

  const response = {
    received: true,
    timestamp: new Date().toISOString(),
    event: {
      name: eventName,
      address,
      txHash,
      blockNumber: payload.blockNumber,
      chainId: payload.chainId ?? 1,
    },
    settlement: {
      detected: settlement.isSettlement,
      reason: settlement.reason ?? null,
      value: settlement.value ?? null,
    },
    alerts: settlement.isSettlement
      ? [
          {
            channel: "discord",
            status: "queued",
            message: `Settlement detected on ${address}: ${settlement.reason} (value ${settlement.value ?? "n/a"})`,
          },
          {
            channel: "email",
            status: "queued",
            message: `Settlement alert for tx ${txHash}`,
          },
        ]
      : [],
  };

  // Log for observability (visible in server logs)
  console.log(
    JSON.stringify({
      level: "info",
      msg: "webhook_processed",
      event: eventName,
      settlement: settlement.isSettlement,
      txHash,
    })
  );

  return NextResponse.json(response, { status: 200 });
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "Sentinel Webhook Receiver",
    endpoints: {
      POST: "/api/webhook — ingest smart contract events",
    },
    docs: "/docs",
  });
}
