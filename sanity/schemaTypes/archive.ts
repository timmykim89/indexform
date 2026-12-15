import { defineField, defineType } from "sanity";

export const archive = defineType({
  name: "archive",
  title: "Archive",
  type: "document",
  fields: [
    defineField({
      name: "orderIndex",
      title: "정렬 번호",
      type: "number",
    }),
    defineField({
      name: "title",
      title: "리스트 타이틀",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "카테고리",
      type: "string",
      options: {
        list: [
          { title: "Curation", value: "curation" },
          { title: "Delivery", value: "delivery" },
          { title: "Execution", value: "execution" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "커버 이미지 (3:4)",
      type: "image",
      options: { hotspot: true },
    }),
    // 기존 필드 이름(brand/location/result/scope)은 그대로 두어 이미 입력한 내용이 유지됩니다.
    defineField({
      name: "brand",
      title: "Title",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "location",
      title: "한글",
      type: "text",
      rows: 14,
      fieldset: "contents",
    }),
    defineField({
      name: "locationEn",
      title: "English",
      type: "text",
      rows: 14,
      fieldset: "contents",
    }),
    defineField({
      name: "result",
      title: "한글",
      type: "text",
      rows: 10,
      fieldset: "menu",
    }),
    defineField({
      name: "resultEn",
      title: "English",
      type: "text",
      rows: 10,
      fieldset: "menu",
    }),
    defineField({
      name: "etc",
      title: "한글",
      type: "text",
      rows: 6,
      fieldset: "etc",
    }),
    defineField({
      name: "etcEn",
      title: "English",
      type: "text",
      rows: 6,
      fieldset: "etc",
    }),
    // 예전 '업무 범위' 입력분. 내용이 있을 때만 보이고, ETC 한글 칸이 비어 있으면 사이트에 대신 표시됩니다.
    defineField({
      name: "scope",
      title: "ETC (이전 입력분)",
      description: "예전 '업무 범위' 내용이에요. 위 ETC 한글 칸으로 옮긴 뒤 지워 주세요.",
      type: "array",
      of: [{ type: "text", rows: 3 }],
      hidden: ({ value }) => !value || (Array.isArray(value) && value.length === 0),
    }),
    defineField({
      name: "verticalImages",
      title: "상세 세로 이미지 (3:4, 2장)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: "horizontalImage",
      title: "상세 가로 이미지 (7:5)",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  fieldsets: [
    {
      name: "contents",
      title: "Contents",
      description: "왼쪽 한글, 오른쪽 영문. 엔터로 나눈 줄은 사이트에도 그대로 보여요.",
      options: { columns: 2 },
    },
    {
      name: "menu",
      title: "Menu",
      description: "예: Pairing HOT TEA with / 다즐링, 빅토리아 스펀지 케이크",
      options: { columns: 2 },
    },
    {
      name: "etc",
      title: "ETC",
      description: "예: Client / Location / Role / Date",
      options: { columns: 2 },
    },
  ],
  orderings: [
    {
      title: "정렬 번호",
      name: "orderIndexAsc",
      by: [{ field: "orderIndex", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});
