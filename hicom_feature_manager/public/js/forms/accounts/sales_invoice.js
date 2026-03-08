const RETRY_DELAYS = [0, 300, 800, 1500];

function afmFetchValues(fieldnames) {
    return Promise.all(
        fieldnames.map((fieldname) =>
            frappe.db.get_single_value("Accounts Feature Manager", fieldname).then((value) => [fieldname, value])
        )
    ).then((entries) => {
        const values = {};
        entries.forEach(([fieldname, value]) => {
            values[fieldname] = Number(value || 0);
        });
        return values;
    });
}

function afmMatchesTiming(frm, timing) {
    if (timing === "draft") return frm.doc.docstatus === 0;
    if (timing === "draft_saved") return frm.doc.docstatus === 0 && !frm.is_new();
    if (timing === "submitted") return frm.doc.docstatus === 1;
    return true;
}

function afmRemoveButton(frm, label, group) {
    RETRY_DELAYS.forEach((delay) => {
        setTimeout(() => {
            frm.remove_custom_button(label, group);
            frm.remove_custom_button(__(label), group ? __(group) : group);
        }, delay);
    });
}

function afmApplyRules(frm, values, rules) {
    rules.forEach((rule) => {
        if (!afmMatchesTiming(frm, rule.timing)) return;
        if (rule.condition && !rule.condition(frm)) return;
        if (values[rule.fieldname]) return;
        afmRemoveButton(frm, rule.label, rule.group);
    });
}

frappe.ui.form.on("Sales Invoice", {
    refresh(frm) {
        afmFetchValues([
            "enable_payment_entry",
            "enable_payment_request",
            "enable_dunning",
            "enable_invoice_discounting",
            "enable_credit_note",
        ]).then((values) => {
            afmApplyRules(frm, values, [
                { fieldname: "enable_payment_entry", label: "Payment", group: "Create", timing: "submitted" },
                { fieldname: "enable_payment_request", label: "Payment Request", group: "Create", timing: "submitted" },
                { fieldname: "enable_dunning", label: "Dunning", group: "Create", timing: "submitted" },
                { fieldname: "enable_invoice_discounting", label: "Invoice Discounting", group: "Create", timing: "submitted" },
                { fieldname: "enable_credit_note", label: "Return / Credit Note", group: "Create", timing: "submitted" },
            ]);
        });
    },
});
