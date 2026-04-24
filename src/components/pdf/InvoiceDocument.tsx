import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer"
import { Invoice, BusinessProfile } from "@/types/invoice.types"

Font.register({
  family: "Helvetica",
  fonts: [],
})

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    padding: 40,
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  companyName: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: "#4f46e5",
    marginBottom: 4,
  },
  companyDetails: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.5,
  },
  invoiceTitle: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: "#4f46e5",
    textAlign: "right",
  },
  invoiceMeta: {
    fontSize: 9,
    color: "#6b7280",
    textAlign: "right",
    lineHeight: 1.6,
    marginTop: 4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginVertical: 16,
  },
  billedTo: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  clientName: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    marginBottom: 2,
  },
  clientDetails: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.5,
  },
  table: {
    marginTop: 8,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    padding: "8 10",
    borderRadius: 4,
  },
  tableRow: {
    flexDirection: "row",
    padding: "8 10",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  colDescription: { flex: 3, fontSize: 9 },
  colQty: { flex: 1, textAlign: "right", fontSize: 9 },
  colUnit: { flex: 1, textAlign: "right", fontSize: 9 },
  colPrice: { flex: 1, textAlign: "right", fontSize: 9 },
  colAmount: { flex: 1, textAlign: "right", fontSize: 9 },
  headerText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#6b7280",
    textTransform: "uppercase",
  },
  totalsSection: {
    alignItems: "flex-end",
    marginTop: 16,
  },
  totalsRow: {
    flexDirection: "row",
    width: 200,
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  totalsLabel: {
    fontSize: 9,
    color: "#6b7280",
  },
  totalsValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
  },
  totalRow: {
    flexDirection: "row",
    width: 200,
    justifyContent: "space-between",
    paddingVertical: 6,
    borderTopWidth: 2,
    borderTopColor: "#4f46e5",
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#4f46e5",
  },
  totalValue: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#4f46e5",
  },
  notes: {
    marginTop: 24,
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 4,
  },
  notesText: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.6,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#9ca3af",
  },
})

function formatMoney(amount: number, currency = "USD") {
  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£" }
  const symbol = symbols[currency] ?? currency
  return `${symbol}${amount.toFixed(2)}`
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateStr
  }
}

interface Props {
  invoice: Invoice & { invoice_items?: Invoice["items"] }
  profile: BusinessProfile | null
}

export function InvoiceDocument({ invoice, profile }: Props) {
  const items = invoice.invoice_items ?? invoice.items ?? []

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>
              {profile?.company_name ?? "Your Company"}
            </Text>
            <Text style={styles.companyDetails}>
              {[
                profile?.address_line1,
                profile?.city && profile?.state
                  ? `${profile.city}, ${profile.state} ${profile.postal_code ?? ""}`
                  : null,
                profile?.email,
                profile?.phone,
              ]
                .filter(Boolean)
                .join("\n")}
            </Text>
          </View>
          <View>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceMeta}>
              {`# ${invoice.invoice_number}\nIssued: ${formatDate(invoice.issue_date)}${
                invoice.due_date ? `\nDue: ${formatDate(invoice.due_date)}` : ""
              }`}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Bill To */}
        <View style={styles.billedTo}>
          <Text style={styles.sectionTitle}>Bill To</Text>
          <Text style={styles.clientName}>{invoice.client_name}</Text>
          {invoice.client_email && (
            <Text style={styles.clientDetails}>{invoice.client_email}</Text>
          )}
          {invoice.client_address && (
            <Text style={styles.clientDetails}>{invoice.client_address}</Text>
          )}
        </View>

        {/* Line Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.colDescription, styles.headerText]}>
              Description
            </Text>
            <Text style={[styles.colQty, styles.headerText]}>Qty</Text>
            <Text style={[styles.colUnit, styles.headerText]}>Unit</Text>
            <Text style={[styles.colPrice, styles.headerText]}>Rate</Text>
            <Text style={[styles.colAmount, styles.headerText]}>Amount</Text>
          </View>

          {items.map((item, i) => (
            <View key={i} style={styles.tableRow}>
              <Text style={styles.colDescription}>{item.description}</Text>
              <Text style={styles.colQty}>{item.quantity}</Text>
              <Text style={styles.colUnit}>{item.unit ?? ""}</Text>
              <Text style={styles.colPrice}>
                {formatMoney(item.unit_price, invoice.currency)}
              </Text>
              <Text style={styles.colAmount}>
                {formatMoney(item.amount, invoice.currency)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalsRow}>
            <Text style={styles.totalsLabel}>Subtotal</Text>
            <Text style={styles.totalsValue}>
              {formatMoney(invoice.subtotal, invoice.currency)}
            </Text>
          </View>
          {invoice.tax_rate > 0 && (
            <View style={styles.totalsRow}>
              <Text style={styles.totalsLabel}>Tax ({invoice.tax_rate}%)</Text>
              <Text style={styles.totalsValue}>
                {formatMoney(invoice.tax_amount, invoice.currency)}
              </Text>
            </View>
          )}
          {invoice.discount_amount > 0 && (
            <View style={styles.totalsRow}>
              <Text style={styles.totalsLabel}>Discount</Text>
              <Text style={styles.totalsValue}>
                -{formatMoney(invoice.discount_amount, invoice.currency)}
              </Text>
            </View>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              {formatMoney(invoice.total, invoice.currency)}
            </Text>
          </View>
        </View>

        {/* Notes */}
        {(invoice.notes || profile?.payment_notes) && (
          <View style={styles.notes}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.notesText}>
              {invoice.notes ?? profile?.payment_notes}
            </Text>
          </View>
        )}

        {/* Footer */}
        <Text style={styles.footer}>
          {profile?.payment_notes ??
            `Payment terms: ${profile?.payment_terms ?? "Net 30"} · Thank you for your business!`}
        </Text>
      </Page>
    </Document>
  )
}
