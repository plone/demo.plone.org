import pytest


class TestSetupAurora:
    def test_aurora_profile_applied(self, profile_last_version):
        """Test that the plone.volto:aurora profile is applied."""
        assert profile_last_version("plone.volto:aurora") == "1000"

    @pytest.mark.parametrize(
        "action_id,url",
        [
            ("plone_setup", "string:/@@controlpanel"),
            ("logout", "string:/logout"),
        ],
    )
    def test_personal_tools_for_aurora(self, portal, action_id, url):
        """Test that the personal tools actions have the Aurora URLs."""
        personal_tools = portal.portal_actions.personal_tools
        assert personal_tools[action_id].url_expr == url
