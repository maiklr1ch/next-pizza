import { Container, Filters, ProductsGroupList, Title, TopBar, Stories } from "@/components/shared";
import { findPizzas, GetSearchParams } from "@/lib/find-pizzas";
import { Suspense } from "react";

export default async function Home({ searchParams }: { searchParams: Promise<GetSearchParams> }) {
    const categories = await findPizzas(await searchParams);

    return (
        <>
            <Container>
                <Title text="Всі піци" size="lg" className="font-extrabold mt-10" />
            </Container>
            <TopBar categories={categories.filter((category) => category.products.length > 0)} />
            <Stories />
            <Container className="mt-10 pb-14">
                <div className="flex gap-[70px]">
                    {/* Фильтрация */}
                    <div className="w-[250px] ">
                        <Suspense>
                            <Filters />
                        </Suspense>
                    </div>

                    {/* Спсиок товаров */}
                    <div className="flex-1">
                        <div className="flex flex-col gap-16">
                            {categories.map(
                                (category) =>
                                    category.products.length > 0 && (
                                        <ProductsGroupList
                                            key={category.id}
                                            categoryId={category.id}
                                            title={category.name}
                                            items={category.products}
                                        />
                                    )
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </>
    );
}
