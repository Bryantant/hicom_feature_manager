frappe.ui.form.on("Project", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_timesheet",
				option_label: "Timesheet",
				group_label: "Create",
				condition: (currentFrm) => !currentFrm.is_new(),
			},
		];

		helper.run(frm, rules);
	},
});

