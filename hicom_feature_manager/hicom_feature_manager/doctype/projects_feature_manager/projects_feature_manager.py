# Copyright (c) 2026, Hicom System and contributors

from frappe.model.document import Document


class ProjectsFeatureManager(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		enable_project: DF.Check
		enable_project_issue: DF.Check
		enable_project_template: DF.Check
		enable_project_update: DF.Check
		enable_task: DF.Check
		enable_timesheet: DF.Check
	# end: auto-generated types
	pass

