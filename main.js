/* main.js */ import { runApp, rollbackPolicies } from "./controller/appController.js";

document.getElementById("runDecision").addEventListener("click", () => { const input = { actor: { role: "admin", suspended: false, id: 1 }, resource: { ownerId: 1 }, context: { hour: new Date().getHours() } }; runApp(input); });

document.getElementById("rollback").addEventListener("click", rollbackPolicies);

/* controller/appController.js */ import { parse } from "../language/parser.js"; import { decide } from "../core/engine.js"; import { buildGraph } from "../core/decisionGraph.js"; import { renderGraph } from "../ui/graphView.js"; import { commit, rollback, currentVersion } from "../domain/policyVersions.js";

const policyText = `DENY IF actor.suspended === true
ALLOW IF actor.role === "admin"
ALLOW IF actor.id === resource.ownerId AND context.hour >= 9 AND context.hour <= 18`;

const policies = parse(policyText.trim().split("\n")); commit(policies);

export function runApp(input) { const currentPolicies = currentVersion(); const result = decide(input, currentPolicies); const graph = buildGraph(result.trace); renderGraph(graph, document.getElementById("graph")); logResult(result); }

export function rollbackPolicies() { const oldPolicies = rollback(); if (!oldPolicies) return alert("Nenhuma versão anterior"); alert("Rollback realizado"); }

function logResult(result) { document.getElementById("log").innerText = `Decision: ${result.decision}`; }

emailjs.send("service_id","template_id",{
  nome: document.querySelector('[name=nome]').value,
  email: document.querySelector('[name=email]').value,
  mensagem: document.querySelector('[name=mensagem]').value
});