import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";
import { exchanges } from "$lib/exchanges";

export const load: PageLoad = ({ params }) => {
    const exchange = exchanges.find((ex) => ex.name.toLowerCase() === params.exchange?.toLowerCase());

    if (!exchange) throw error(404, "Exchange not found");

    return {
        exchange,
    };
};
