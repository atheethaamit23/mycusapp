// Copyright (c) 2025, atheetha and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Invoice Sale", {
// 	refresh(frm) {

// 	},
// });
frappe.ui.form.on('Invoice Sale', {
  items_on_form_rendered(frm) {
    calculate_totals(frm);
  },
  items_add(frm) {
    calculate_totals(frm);
  },
  items_remove(frm) {
    calculate_totals(frm);
  },
  paid_amount(frm) {
    calculate_outstanding(frm);
  }
});

// Child table triggers
frappe.ui.form.on('Invoice Sale Item', {
  qty(frm, cdt, cdn) {
    update_amount(frm, cdt, cdn);
  },
  rate(frm, cdt, cdn) {
    update_amount(frm, cdt, cdn);
  }
});

function update_amount(frm, cdt, cdn) {
  let row = locals[cdt][cdn];
  row.amount = (row.qty || 0) * (row.rate || 0);
  frm.refresh_field('items');
  calculate_totals(frm);
}

function calculate_totals(frm) {
  let subtotal = 0;
  if(frm.doc.items) {
    frm.doc.items.forEach(row => {
      subtotal += row.amount || 0;
    });
  }
  let taxes = subtotal * 0.05;  // Modify as needed
  let grand_total = subtotal + taxes;

  frm.set_value('subtotal', subtotal);
  frm.set_value('taxes', taxes);
  frm.set_value('grand_total', grand_total);

  calculate_outstanding(frm);
}

function calculate_outstanding(frm) {
  let paid = frm.doc.paid_amount || 0;
  let outstanding = (frm.doc.grand_total || 0) - paid;
  frm.set_value('outstanding_amount', outstanding);
}

