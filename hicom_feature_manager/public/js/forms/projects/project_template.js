frappe.ui.form.on("Project Template", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		helper.run(frm, []);
	},
});

