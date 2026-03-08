# Copyright (c) 2026, Hicom System and contributors

from frappe.model.document import Document


class CRMFeatureManager(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		enable_lead: DF.Check
		enable_opportunity: DF.Check
		enable_prospect: DF.Check
	# end: auto-generated types
	pass

