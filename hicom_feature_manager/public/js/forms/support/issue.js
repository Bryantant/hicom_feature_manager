frappe.ui.form.on("Issue", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_task",
				option_label: "Task",
				group_label: "Create",
				condition: (currentFrm) => currentFrm.doc.status !== "Closed",
			},
		];

		helper.run(frm, rules);
	},
});

