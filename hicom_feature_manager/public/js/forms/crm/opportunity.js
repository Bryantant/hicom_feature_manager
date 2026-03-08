frappe.ui.form.on("Opportunity", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_supplier_quotation",
				option_label: "Supplier Quotation",
				group_label: "Create",
				condition: (currentFrm) =>
					!currentFrm.is_new() && currentFrm.doc.status !== "Lost" && currentFrm.doc.items,
			},
			{
				fieldname: "enable_request_for_quotation",
				option_label: "Request For Quotation",
				group_label: "Create",
				condition: (currentFrm) =>
					!currentFrm.is_new() && currentFrm.doc.status !== "Lost" && currentFrm.doc.items,
			},
			{
				fieldname: "enable_quotation",
				option_label: "Quotation",
				group_label: "Create",
				condition: (currentFrm) => !currentFrm.is_new() && currentFrm.doc.status !== "Lost",
			},
		];

		helper.run(frm, rules);
	},
});

