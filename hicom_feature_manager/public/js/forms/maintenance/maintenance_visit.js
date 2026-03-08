frappe.ui.form.on("Maintenance Visit", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_maintenance_schedule",
				option_label: "Maintenance Schedule",
				group_label: "Get Items From",
				timing: "draft",
			},
			{
				fieldname: "enable_warranty_claim",
				option_label: "Warranty Claim",
				group_label: "Get Items From",
				timing: "draft",
			},
			{
				fieldname: "enable_sales_order",
				option_label: "Sales Order",
				group_label: "Get Items From",
				timing: "draft",
			},
		];

		helper.run(frm, rules);
	},
});

