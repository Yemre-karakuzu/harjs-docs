<script setup lang="ts">
import { h, ref } from "vue";
import { Button, Icon, Notification } from "@harjs/vue-ui";

const actions = [
  {
    id: "invite",
    label: "Invite teammate",
    icon: "UserPlus",
    status: "success",
    title: "Invitation sent",
    message: "Your teammate can now join the workspace.",
  },
  {
    id: "revoke",
    label: "Revoke access",
    icon: "UserMinus",
    status: "error",
    title: "Access removed",
    message: "The member can no longer open this workspace.",
  },
  {
    id: "link",
    label: "Create invite link",
    icon: "LinkSimple",
    status: "information",
    title: "Invite link created",
    message: "Share the secure link with your team.",
  },
  {
    id: "copy",
    label: "Copy workspace ID",
    icon: "Copy",
    status: "information",
    title: "Workspace ID copied",
    message: "You can paste it into a support request.",
  },
  {
    id: "access",
    label: "Check permissions",
    icon: "ShieldWarning",
    status: "warning",
    title: "Permissions need review",
    message: "Some members have access that may be outdated.",
  },
] as const;

type Action = (typeof actions)[number];

const trigger = ref(false);
const active = ref<Action>(actions[0]);

function run(action: Action) {
  active.value = action;
  trigger.value = !trigger.value;
}
</script>

<template>
  <div class="demo-notification-card">
    <div class="demo-notification-card-head">
      <span class="demo-notification-card-icon" aria-hidden="true">
        <Icon icon="UsersThree" :size="20" />
      </span>
      <div>
        <strong>Team workspace</strong>
        <p>Manage members and access</p>
      </div>
    </div>
    <div class="demo-notification-card-actions">
      <Button
        v-for="action in actions"
        :key="action.id"
        variant="surface-borderless"
        color="gray"
        size="sm"
        align="left"
        full-width
        :icon="{ element: h(Icon, { icon: action.icon, size: 16 }), position: 'start' }"
        @click="run(action)"
      >
        {{ action.label }}
      </Button>
    </div>
    <Notification
      :title="active.title"
      :message="active.message"
      :status="active.status"
      direction="bottom-left"
      :trigger="trigger"
    />
  </div>
</template>
