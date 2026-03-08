frappe.ui.form.on("Maintenance Schedule", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_sales_order",
				option_label: "Sales Order",
				group_label: "Get Items From",
				timing: "draft",
			},
			{
				fieldname: "enable_maintenance_visit",
				option_label: "Maintenance Visit",
				group_label: "Create",
				timing: "submitted",
				condition: (currentFrm) =>
					(currentFrm.doc.schedules || []).some(
						(schedule) => schedule.completion_status === "Pending"
					),
			},
		];

		helper.run(frm, rules);
	},
});

