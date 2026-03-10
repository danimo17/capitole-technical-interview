<script setup lang="ts">
// import '~/assets/css/test-path.css';
// import { buildCategoryPath } from '~~/helpers/path.helpers';

const categories: Category[] = [
  {
    name: 'category1',
    subcategories: [
      {
        name: 'category2',
        subcategories: [],
      },
      {
        name: 'category3',
        subcategories: [
          {
            name: 'category4',
            subcategories: [],
          },
        ],
      },
    ],
  },
  {
    name: 'category5',
    subcategories: [],
  },
];

const pathCategory4 = computed(
  () => buildCategoryPath(categories, 'category4') ?? 'No path found',
);
const pathCategory2 = computed(
  () => buildCategoryPath(categories, 'category2') ?? 'No path found',
);
const pathCategory5 = computed(
  () => buildCategoryPath(categories, 'category5') ?? 'No path found',
);
</script>

<template>
  <main class="test-path-page">
    <h1>Test Path</h1>

    <section class="paths">
      <div class="path-row">
        <span class="label">'category4':</span>
        <span class="value">{{ pathCategory4 }}</span>
      </div>

      <div class="path-row">
        <span class="label">'category2':</span>
        <span class="value">{{ pathCategory2 }}</span>
      </div>

      <div class="path-row">
        <span class="label">'category5':</span>
        <span class="value">{{ pathCategory5 }}</span>
      </div>
    </section>
  </main>
</template>

