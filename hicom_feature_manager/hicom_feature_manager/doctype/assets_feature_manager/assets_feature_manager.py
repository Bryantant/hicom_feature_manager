# Copyright (c) 2026, Hicom System and contributors

from frappe.model.document import Document


class AssetsFeatureManager(Document):
	# begin: auto-generated types
	# This code is auto-generated. Do not modify anything in this block.

	from typing import TYPE_CHECKING

	if TYPE_CHECKING:
		from frappe.types import DF

		enable_asset: DF.Check
		enable_asset_category: DF.Check
		enable_asset_maintenance: DF.Check
		enable_asset_movement: DF.Check
		enable_asset_repair: DF.Check
		enable_asset_value_adjustment: DF.Check
	# end: auto-generated types
	pass

