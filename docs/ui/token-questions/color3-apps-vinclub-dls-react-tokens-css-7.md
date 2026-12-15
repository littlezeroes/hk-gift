# Colour packet 7: unresolved shared material colours

These declarations remain unchanged because each colour participates in more than one material or shadow role; a single purpose token would conflate those roles. Splitting their call sites is outside this packet's allowed files. References below are in `apps/vinclub/dls/react/styles/utilities/visuals.css`, unless otherwise stated.

| Variable suffix | Uses requiring a decision |
| --- | --- |
| `rgba-0-0-0-point-55` | Pocket mark drop shadow and dark action-surface shadows; also `packages/design-system/src/react-dom/styles/overlays/siri-search.css` shadow. |
| `rgba-0-0-0-point-26` | Graphite card shadow and dark action background. |
| `cb22b0b0` | Engraving highlight and other wallet uses, including `styles/utilities/vsp.css`. |
| `rgba-0-0-0-point-25` | Engraving shadow and dark button conic-gradient stop. |
| `rgba-0-0-0-point-6` | Dark card engraving shadows and another surface shadow. |
| `2a950541` | Wallet inset edge and glass pocket gradient stop. |
| `rgba-0-0-0-point-5` | Wallet inset shadow and dark surface shadows. |
| `rgba-31-26-24-point-1` | Multiple wallet and action shadows, icon drop shadow, and loading skeleton colour. |
| `rgba-31-26-24-point-14` | Wallet shadow and icon drop shadow (`styles/utilities/vsp.css`). |

Decide whether to split each shared legacy alias by use before assigning purpose-specific colour tokens. Values are retained exactly in the meantime.
