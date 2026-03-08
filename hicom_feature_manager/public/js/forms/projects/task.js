frappe.ui.form.on("Task", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_timesheet",
				option_label: "Timesheet",
				group_label: "Create",
			},
		];

		helper.run(frm, rules);
	},
});

