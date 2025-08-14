# Copyright (c) 2025, atheetha and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class InvoiceSale(Document):
	pass


@frappe.whitelist()
def calculate_totals(doc, method=None):
    subtotal = 0

    if not doc.items:
        return

    for item in doc.items:
        item.qty = item.qty or 0
        item.rate = item.rate or 0
        item.amount = item.qty * item.rate
        subtotal += item.amount

    taxes = subtotal * 0.10
    grand_total = subtotal + taxes
    paid_amount = doc.paid_amount or 0
    outstanding = grand_total - paid_amount

    doc.subtotal = subtotal
    doc.taxes = taxes
    doc.grand_total = grand_total
    doc.outstanding_amount = outstanding

