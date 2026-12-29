---
name: create-easy-read-picture
description: Alias for create-easy-read-figure. Create, choose, brief, or check a picture, image, illustration, symbol, or photo for Easy Read information for people with a learning disability, including pictures for abstract terms such as consent, eligibility, or rights, and image-generation prompts for Easy Read. Loads the create-easy-read-figure skill and follows it. Do not use to write or convert Easy Read text (use make-easy-to-read), or for general image generation, logos, or website alt text.
license: AGPL-3.0-or-later
metadata:
  author: designerzen
  version: "1.0"
---

# Create Easy Read Picture

This skill is another name for [`create-easy-read-figure`](../create-easy-read-figure/SKILL.md). It has no guidance of its own.

1. Read [`create-easy-read-figure/SKILL.md`](../create-easy-read-figure/SKILL.md) and follow it for the whole request. If you have already loaded that skill, carry on with it and do not start again.
2. If another skill called this one, pass its input on unchanged and use the called-by-another-skill mode.
3. If `create-easy-read-figure` is not installed, stop and tell the user to install it with `npx skills@latest add designerzen/a11y-skills`. Do not make up the method. If another skill called this one, return “`create-easy-read-figure` is not installed” so that it can use its own fallback.
