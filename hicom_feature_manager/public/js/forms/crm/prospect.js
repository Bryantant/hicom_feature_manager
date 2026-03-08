frappe.ui.form.on("Prospect", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_opportunity",
				option_label: "Opportunity",
				group_label: "Create",
				condition: (currentFrm) => !currentFrm.is_new(),
			},
		];

		helper.run(frm, rules);
	},
});

