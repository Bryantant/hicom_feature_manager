frappe.ui.form.on("Asset Capitalization", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		helper.run(frm, []);
	},
});

