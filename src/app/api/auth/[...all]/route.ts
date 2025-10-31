//AULA 2
import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";
// Expõem duas rotas: GET e POST
export const { GET, POST } = toNextJsHandler(auth.handler);
