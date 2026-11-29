"use client";

import { useState } from "react";

import Button from "@/components/ui/Button";
import styles from "./EngineeringLabDemo.module.css";

type Layer = {
  title: string;
  nodes: readonly string[];
};

type Scenario = {
  name: string;
  active: readonly string[];
  result: string;
};

type Demo = {
  name: string;
  prompt: string;
  layers: readonly Layer[];
  scenarios: readonly [Scenario, ...Scenario[]];
};

const demos = {
  architecture: {
    name: "Trace a change",
    prompt: "Choose an example to see which parts of the frontend it would touch.",
    layers: [
      { title: "Product surfaces", nodes: ["Storefront", "Admin", "Vendor"] },
      { title: "Code ownership", nodes: ["Shared design system", "Vendor feature"] },
    ],
    scenarios: [
      {
        name: "Shared button",
        active: ["Storefront", "Admin", "Vendor", "Shared design system"],
        result: "One shared component can update the button in Storefront, Admin, and Vendor.",
      },
      {
        name: "Vendor-only layout",
        active: ["Vendor", "Vendor feature"],
        result: "The layout change lives inside the Vendor feature and affects this panel.",
      },
    ],
  },
  caching: {
    name: "Replay a request",
    prompt: "Compare two cache states in a simplified storefront request.",
    layers: [
      { title: "Homepage request", nodes: ["Browser", "Homepage cache", "Origin"] },
    ],
    scenarios: [
      {
        name: "Cache miss",
        active: ["Browser", "Homepage cache", "Origin"],
        result: "The cache forwards the request to the origin. The response can be stored for a later request.",
      },
      {
        name: "Cache hit",
        active: ["Browser", "Homepage cache"],
        result: "The cache serves a stored response directly to the browser.",
      },
    ],
  },
} satisfies Record<string, Demo>;

type DemoId = keyof typeof demos;
const demoIds = Object.keys(demos) as DemoId[];

const EngineeringLabDemo = () => {
  const [selection, setSelection] = useState<{ demo: DemoId; scenario: number }>({
    demo: "architecture",
    scenario: 0,
  });
  const demo: Demo = demos[selection.demo];
  const scenario = demo.scenarios[selection.scenario];

  return (
    <div className={styles.lab}>
      <div role="group" aria-label="Engineering demos" className={styles.demos}>
        {demoIds.map((id) => (
          <Button
            key={id}
            type="button"
            size="md"
            shape="square"
            variant={id === selection.demo ? "primary" : "ghost"}
            className="min-h-11 px-3 sm:px-4"
            aria-pressed={id === selection.demo}
            aria-controls="engineering-lab-demo"
            onClick={() => setSelection({ demo: id, scenario: 0 })}
          >
            {demos[id].name}
          </Button>
        ))}
      </div>

      <div id="engineering-lab-demo" className={styles.body}>
        <div className={styles.controls}>
          <p className="text-body-md text-body">{demo.prompt}</p>
          <div role="group" aria-label={`${demo.name} examples`} className={styles.scenarios}>
            {demo.scenarios.map((example, index) => (
              <Button
                key={example.name}
                type="button"
                size="md"
                shape="square"
                variant="chrome"
                className="min-h-11 px-3 aria-pressed:border-accent-brand aria-pressed:bg-accent-brand-soft aria-pressed:text-accent-brand"
                aria-pressed={index === selection.scenario}
                onClick={() => setSelection({ demo: selection.demo, scenario: index })}
              >
                {example.name}
              </Button>
            ))}
          </div>
          <p role="status" className={styles.result}>{scenario.result}</p>
        </div>

        <div className={styles.diagram} aria-hidden="true" data-demo={selection.demo}>
          {demo.layers.map((layer) => (
            <div key={layer.title} className={styles.layer}>
              <p className={styles.layerLabel}>{layer.title}</p>
              <div className={styles.nodes}>
                {layer.nodes.map((node) => (
                  <div key={node} className={styles.node} data-active={scenario.active.includes(node)}>
                    <span className={styles.indicator} />
                    <span>{node}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EngineeringLabDemo;
