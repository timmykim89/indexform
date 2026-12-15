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
    // 필드 이름(brand/location/result/scope)은 그대로 두어 기존에 입력한 내용이 유지됩니다.
    // 화면에 보이는 항목명과 입력칸 형태만 바뀝니다.
    defineField({
      name: "brand",
      title: "Title",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "location",
      title: "Contents",
      description: "소개 문단과 설명. 엔터로 줄을 바꾸면 사이트에도 그대로 줄바꿈됩니다.",
      type: "text",
      rows: 12,
    }),
    defineField({
      name: "result",
      title: "Menu",
      description: "예: Pairing HOT TEA with / 다즐링, 빅토리아 스펀지 케이크 …",
      type: "text",
      rows: 10,
    }),
    defineField({
      name: "scope",
      title: "ETC",
      description: "예: Client / Location / Role / Date, 영문 버전 등. 한 칸에 여러 줄로 써도 됩니다.",
      type: "array",
      of: [{ type: "text", rows: 6 }],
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
