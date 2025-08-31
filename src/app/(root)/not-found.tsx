import { InfoBlock } from "@/components";

export default function NotFoundPage() {
  return <div className="flex flex-col items-center justify-center mt-40">
    <InfoBlock 
      title="Сторінку не знайдено"
      text="Перевірте коректність введеної адреси або спробуйте пізніше"
      imageUrl="/assets/images/not-found.png"
    />
  </div>
}