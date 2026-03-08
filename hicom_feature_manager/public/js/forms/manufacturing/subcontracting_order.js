frappe.ui.form.on("Subcontracting Order", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_stock_entry",
				option_label: "Return of Components",
				group_label: "Create",
				timing: "submitted",
			},
			{
				fieldname: "enable_stock_entry",
				option_label: "Material to Supplier",
				group_label: "Transfer",
				timing: "submitted",
			},
		];

		helper.run(frm, rules);
	},
});
