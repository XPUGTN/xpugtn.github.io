---
title: "403 Forbidden! Gestire l'autorizzazione distribuita con OPA, OPAL e GraphQL"
date: 2026-03-19T17:45:00.000Z
endDate: 2026-03-19T20:15:00.000Z
format: talk
speakers:
  - leonardo-rossi
location:
  name: Afliant
  address: Via di Madonna Bianca, 104, 38123 Trento TN
luma:
  url: https://luma.com/qblydfd9
  eventId: evt-OCGuBxD4NIHI1X3
cover: /images/events/2026-03-19-403-forbidden-gestire-l-autorizzazione-distribuita-con-opa-opal-e-graphql.webp
---

L'autorizzazione in architetture distribuite è una sfida complessa: logiche sparse nei microservizi, difficoltà di manutenzione e rischi di inconsistenza sono problemi comuni. In questo talk presenterò come ho affrontato queste criticità in un caso reale, implementando una soluzione basata su Open Policy Agent (OPA), Open Policy Administration Layer (OPAL) e GraphQL. Partiremo da un requisito di business concreto: gestire permessi granulari su risorse condivise in un'architettura multi-tenant, dove diverse tipologie di utenti devono accedere alle stesse risorse con livelli di autorizzazione differenti. Vedremo come OPA ha permesso di centralizzare la logica di autorizzazione attraverso policy dichiarative, come OPAL ha risolto il problema della distribuzione in tempo reale dei dati necessari alle decisioni, e come GraphQL ha reso possibile un controllo fine e preciso sulle informazioni visibili ai client. Un talk pratico e orientato al codice per chi vuole implementare policy-as-code.
