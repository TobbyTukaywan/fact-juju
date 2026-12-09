import facts from "./facts.json";

export default {
    async fetch(request) {
        const { pathname } = new URL(request.url);

        const headers = {
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-store"
        };

        switch (pathname) {
            case "/facts":
                return Response.json(facts, { headers });

            case "/facts/random":
                const fact = facts[
                    Math.floor(Math.random() * facts.length)
                ];
                return Response.json(fact, { headers });

            default:
                return new Response("Not found", { status: 404 });
        }
    }
};
