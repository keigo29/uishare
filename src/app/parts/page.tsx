"use client";
import React, { useEffect, useState } from "react";
import PageTitle from "@/components/atoms/title/title";
import Container from "@/components/layout/Container/container";
import Card from "@/components/molecules/Card/card";

type ComponentData = {
    id: number;
    name: string;
    category: string;
    description: string;
    code: string;
    style: string;
    image: string;
    created_at: string;
  };

export default function Parts() {
    const [components, setComponents] = useState<ComponentData[]>([]);
    useEffect(() => {
        const fetchComponents = async () => {
          try {
            const res = await fetch('/api/components');
            if (!res.ok) throw new Error("データの取得に失敗しました");
            const data: ComponentData[] = await res.json();
            setComponents(data);
          } catch (error) {
            console.error(error);
          }
        };
        fetchComponents();
      }, []);

    return (
        <section className="Inner">
              <PageTitle label="UI HUB" />
              <Container flex>
                {
                    components.map(component =>
                        <Card
                        key={component.id}
                        id={component.id}
                        name={component.name}
                        imageUrl={component.image}
                        category={component.category}
                        description={component.description}
                        code={component.code} // ← ココ！
                        style={component.style} // ← ココ！
                      />
                    )
                }
              </Container>
        </section>
    );
}
