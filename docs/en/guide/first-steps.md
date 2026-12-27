# Your first campaign

This walkthrough prepares an outbound call campaign from scratch. You need administrator permissions and a phone line that is already configured.

1. **Create the people.** In **My team › People**, select **New user** and create at least one agent. [More detail](/en/settings/people)
2. **Check the schedule.** In **Calling schedules**, confirm there is one that allows calls at this time. [More detail](/en/inbound/schedules)
3. **Create the campaign.** In **Campaigns › My campaigns**, select **New campaign**. Enter the code and name, choose the dialing type and the trunk, and create it. [More detail](/en/campaigns/overview)
4. **Test the line.** In the campaign's **⋯** button, choose **Test call** and dial your own phone.
5. **Load customers.** In **Customers › Import customers**, upload your file to a new list for that campaign. [More detail](/en/customers/import)
6. **Sign in as an agent.** Use the account from step 1, choose the campaign and select **Ready**. [More detail](/en/agent/overview)
7. **Watch.** **Team performance › Live now** shows the agent and the calls. [More detail](/en/supervisor/live)

::: tip Start in manual mode
Use manual or progressive dialing for the first few days. Switch to predictive when several agents are connected and you know your contact rate.
:::

## If no calls go out

Check, in this order:

1. The campaign is active and the agent is in **Ready**, not paused.
2. The list is active and has dialable records.
3. The customer's local time is within the campaign schedule.
4. The chosen trunk is active in **Settings › Phone lines**.

There are more cases in [Troubleshooting](/en/system/troubleshooting).
