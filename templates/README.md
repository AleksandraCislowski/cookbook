# Recipe Templates

Use `recipe-template.md` as the starting point for new recipes.

Recommended workflow:

```bash
npm run new-recipe -- "Recipe Name"
```

The script creates:

```txt
recipes/recipe-name.md
```

Each recipe should have one matching image:

```txt
public/images/recipes/recipe-name.jpg
```

The script is safer than copying the template manually because it keeps the slug
and markdown filename aligned.

Set `cuisine` to at least two applicable cuisine names from the existing list,
separated by commas, for example `cuisine: Włoska, Nowoczesna`. Each cuisine is
shown and filtered separately.

After adding the source image, optimize it:

```bash
npm run optimize-recipe-image -- recipe-name
```
