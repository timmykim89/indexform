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
    // 기존 필드 이름(brand/location)은 그대로 두어 이미 입력한 내용이 유지됩니다.
    defineField({
      name: "brand",
      title: "Title",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "location",
      title: "Contents",
      description: "소개, Menu, Client/Location/Role/Date, 영문까지 자유롭게 이어서 쓰세요. 엔터로 나눈 줄은 사이트에도 그대로 보여요.",
      type: "text",
      rows: 24,
    }),
    // 예전 Menu / ETC 입력분. 내용이 있을 때만 보이고, 사이트에서는 Contents 뒤에 이어서 표시됩니다.
    defineField({
      name: "result",
      title: "Menu (이전 입력분)",
      description: "Contents 칸으로 옮긴 뒤 비워 주세요. 비우면 이 칸은 사라져요.",
      type: "text",
      rows: 6,
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: "scope",
      title: "ETC (이전 입력분)",
      description: "Contents 칸으로 옮긴 뒤 지워 주세요. 비우면 이 칸은 사라져요.",
      type: "array",
      of: [{ type: "text", rows: 3 }],
      hidden: ({ value }) =>
        !Array.isArray(value) || value.every((v) => !String(v ?? "").trim()),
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
