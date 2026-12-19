import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { formatRand, getProduct } from "@/lib/products"

const ADMIN_EMAIL = process.env.ORDER_EMAIL ?? "info@marclink.co.za"
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev"

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "")

type ResolvedLine = { name: string; quality: string; qty: number; price: number; lineTotal: number }

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      {
        message:
          "Online ordering is not switched on yet. Please call 079 664 4820 and we will help you right away.",
      },
      { status: 503 },
    )
  }

  try {
    const body = await request.json()
    const rawItems: unknown[] = Array.isArray(body?.items) ? body.items : []
    const customer = body?.customer ?? {}

    const name = asText(customer.name)
    const phone = asText(customer.phone)
    const email = asText(customer.email)
    const notes = asText(customer.notes)

    if (!name || !phone) {
      return NextResponse.json(
        { message: "Please enter your name and phone number so we can confirm your order." },
        { status: 400 },
      )
    }

    // Prices are always re-read from the catalogue so the browser cannot change them.
    const lines: ResolvedLine[] = rawItems.flatMap((raw) => {
      const item = (raw ?? {}) as { id?: unknown; qty?: unknown }
      const product = getProduct(asText(item.id))
      if (!product) return []

      const qty = Math.min(50, Math.max(1, Number(item.qty) || 1))
      return [
        {
          name: `${product.brand} ${product.name}`,
          quality: product.quality,
          qty,
          price: product.price,
          lineTotal: product.price * qty,
        },
      ]
    })

    if (lines.length === 0) {
      return NextResponse.json({ message: "Your cart is empty." }, { status: 400 })
    }

    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0)
    const orderId = `MRC-${Date.now().toString().slice(-8)}`

    const rows = lines
      .map(
        (line) => `
          <tr>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
              <strong>${escapeHtml(line.name)}</strong><br />
              <span style="color:#6b7280;font-size:12px;">${escapeHtml(line.quality)}</span>
            </td>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;text-align:center;">${line.qty}</td>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;text-align:right;">${formatRand(line.price)}</td>
            <td style="padding:10px;border-bottom:1px solid #e5e7eb;text-align:right;"><strong>${formatRand(line.lineTotal)}</strong></td>
          </tr>`,
      )
      .join("")

    const htmlContent = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;">
        <div style="background:#2563eb;color:#ffffff;padding:20px;text-align:center;">
          <h1 style="margin:0;font-size:22px;">MARCLINK TECHNOLOGIES</h1>
          <p style="margin:6px 0 0 0;">New LCD Shop Order Request</p>
        </div>
        <div style="padding:20px;">
          <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:16px;border-radius:8px;text-align:center;margin-bottom:20px;">
            <h2 style="margin:0;color:#1d4ed8;">Order ${orderId}</h2>
          </div>

          <h3 style="color:#111827;">Customer</h3>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Phone:</strong> <a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></p>
          <p><strong>Email:</strong> ${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : "Not provided"}</p>
          ${notes ? `<p><strong>Notes:</strong></p><p style="background:#f9fafb;padding:12px;border-radius:6px;">${escapeHtml(notes)}</p>` : ""}

          <h3 style="color:#111827;margin-top:24px;">Items</h3>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <thead>
              <tr style="background:#f3f4f6;">
                <th style="padding:10px;text-align:left;">Part</th>
                <th style="padding:10px;text-align:center;">Qty</th>
                <th style="padding:10px;text-align:right;">Unit</th>
                <th style="padding:10px;text-align:right;">Total</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>

          <p style="text-align:right;font-size:18px;margin-top:20px;">
            <strong>Order total: ${formatRand(total)}</strong>
          </p>

          <div style="background:#ecfdf5;padding:14px;border-radius:8px;margin-top:20px;text-align:center;">
            <p style="margin:0;color:#047857;font-weight:bold;">
              Action: phone the customer to confirm stock, fitment and payment.
            </p>
          </div>
        </div>
      </div>`

    const resend = new Resend(apiKey)
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New LCD order ${orderId} - ${name} (${formatRand(total)})`,
      html: htmlContent,
    })

    if (result.error) {
      console.error("Order email failed:", result.error)
      return NextResponse.json(
        { message: "We could not send your order. Please call 079 664 4820 instead." },
        { status: 502 },
      )
    }

    return NextResponse.json({ success: true, orderId, total, itemCount: lines.length })
  } catch (error) {
    console.error("Order request failed:", error)
    return NextResponse.json(
      { message: "Something went wrong while sending your order. Please call 079 664 4820." },
      { status: 500 },
    )
  }
}
