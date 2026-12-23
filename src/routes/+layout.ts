import { userStore } from "$lib/stores/auth";

export const load = ({ data }) => {
    userStore.set(data.user);
};
