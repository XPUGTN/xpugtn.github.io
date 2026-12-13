---
title: LLM@localhost
date: 2026-12-10T17:45:00.000Z
endDate: 2026-12-10T20:00:00.000Z
format: talk
speakers:
  - gianni-bombelli
location:
  name: Spazio Contentissimo
  address: Via Piave, 7, 38122 Trento TN
luma:
  url: https://luma.com/gn2crip4
  eventId: evt-3XR9LzvCcdIWztq
cover: /images/events/2026-12-10-llm-at-localhost.webp
---

**Oltre i token al secondo: cosa serve per far lavorare davvero un LLM sul proprio laptop**

Si può usare davvero un LLM locale per programmare, ragionare e comandare agenti, senza cloud? Serve davvero un desktop con scheda video dedicata o un Mac?

Per scoprirlo ho trasformato un laptop con APU AMD in un piccolo laboratorio di inferenza: Ollama e llama.cpp, ROCm e Vulkan, modelli quantizzati, KV cache, ottimizzazioni dei parametri e contesti fino a 128k token.

Il talk racconta un percorso fatto di benchmark, risultati inattesi e qualche falso mito. Il backend più veloce non è necessariamente quello utilizzabile, una quantizzazione apparentemente innocua può compromettere drasticamente la qualità e il modello che vince in token al secondo può perdere quando deve completare un compito reale.

L’obiettivo finale non è trovare il benchmark perfetto, ma sperimentare, imparare e costruire un ambiente di lavoro locale, controllabile e realmente utile. Gli esperimenti vanno dalla scelta del modello all’integrazione con gli agenti, fino alla prova più importante, quella sul campo.
