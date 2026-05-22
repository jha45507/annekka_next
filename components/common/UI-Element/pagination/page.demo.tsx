"use client";

import { useState } from "react";
import Pagination from "./Pagination";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center">
      <span className="w-24 shrink-0 text-sm text-gray-400 dark:text-gray-500 font-mono">{label}</span>
      {children}
    </div>
  );
}

export default function PaginationDemo() {
  const [page1, setPage1] = useState(5);
  const [page2, setPage2] = useState(3);
  const [page3, setPage3] = useState(7);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Pagination
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Material-inspired pagination for Next.js · Tailwind CSS 4 · TypeScript
          </p>
        </div>

        {/* Variants */}
        <Section title="Variants">
          <Row label="outlined">
            <Pagination
              count={10}
              page={page1}
              onChange={(_, p) => setPage1(p)}
              variant="outlined"
              color="primary"
            />
          </Row>
          <Row label="contained">
            <Pagination
              count={10}
              page={page1}
              onChange={(_, p) => setPage1(p)}
              variant="contained"
              color="primary"
            />
          </Row>
          <Row label="text">
            <Pagination
              count={10}
              page={page1}
              onChange={(_, p) => setPage1(p)}
              variant="text"
              color="primary"
            />
          </Row>
        </Section>

        {/* Colors */}
        <Section title="Colors">
          <Row label="primary">
            <Pagination count={10} defaultPage={4} variant="outlined" color="primary" />
          </Row>
          <Row label="secondary">
            <Pagination count={10} defaultPage={4} variant="outlined" color="secondary" />
          </Row>
          <Row label="standard">
            <Pagination count={10} defaultPage={4} variant="outlined" color="standard" />
          </Row>
          <Row label="contained">
            <Pagination count={10} defaultPage={4} variant="contained" color="secondary" />
          </Row>
        </Section>

        {/* Sizes */}
        <Section title="Sizes">
          <Row label="sm">
            <Pagination count={10} defaultPage={3} size="sm" variant="outlined" color="primary" />
          </Row>
          <Row label="md">
            <Pagination count={10} defaultPage={3} size="md" variant="outlined" color="primary" />
          </Row>
          <Row label="lg">
            <Pagination count={10} defaultPage={3} size="lg" variant="outlined" color="primary" />
          </Row>
        </Section>

        {/* Shapes */}
        <Section title="Shapes">
          <Row label="circular">
            <Pagination count={10} defaultPage={3} shape="circular" variant="outlined" color="primary" />
          </Row>
          <Row label="rounded">
            <Pagination count={10} defaultPage={3} shape="rounded" variant="outlined" color="primary" />
          </Row>
          <Row label="square">
            <Pagination count={10} defaultPage={3} shape="square" variant="outlined" color="primary" />
          </Row>
        </Section>

        {/* Ranges */}
        <Section title="Siblings & Boundaries">
          <Row label="sibling=2">
            <Pagination
              count={20}
              page={page2}
              onChange={(_, p) => setPage2(p)}
              siblingCount={2}
              variant="outlined"
              color="primary"
            />
          </Row>
          <Row label="boundary=2">
            <Pagination
              count={20}
              page={page2}
              onChange={(_, p) => setPage2(p)}
              boundaryCount={2}
              variant="outlined"
              color="primary"
            />
          </Row>
          <Row label="both=2">
            <Pagination
              count={20}
              page={page2}
              onChange={(_, p) => setPage2(p)}
              siblingCount={2}
              boundaryCount={2}
              variant="outlined"
              color="primary"
            />
          </Row>
        </Section>

        {/* Navigation Controls */}
        <Section title="Navigation controls">
          <Row label="first+last">
            <Pagination
              count={10}
              defaultPage={1}
              showFirstButton
              showLastButton
              variant="outlined"
              color="primary"
            />
          </Row>
          <Row label="no prev/next">
            <Pagination
              count={10}
              defaultPage={5}
              hidePrevButton
              hideNextButton
              variant="outlined"
              color="primary"
            />
          </Row>
          <Row label="all controls">
            <Pagination
              count={10}
              defaultPage={5}
              showFirstButton
              showLastButton
              variant="contained"
              color="primary"
            />
          </Row>
        </Section>

        {/* Disabled */}
        <Section title="Disabled state">
          <Row label="disabled">
            <Pagination count={10} defaultPage={5} disabled variant="outlined" color="primary" />
          </Row>
        </Section>

        {/* Large page counts */}
        <Section title="Large page count">
          <Row label="100 pages">
            <Pagination
              count={100}
              page={page3}
              onChange={(_, p) => setPage3(p)}
              siblingCount={1}
              boundaryCount={1}
              variant="outlined"
              color="primary"
            />
          </Row>
          <p className="text-sm text-gray-500 dark:text-gray-400 pl-32">
            Current page: <strong className="text-gray-700 dark:text-gray-300">{page3}</strong>
          </p>
        </Section>

        {/* Custom render */}
        <Section title="Custom renderItem">
          <Row label="custom">
            <Pagination
              count={10}
              defaultPage={4}
              variant="text"
              color="primary"
              renderItem={(props) => {
                if (props.type === "page") {
                  return (
                    <li key={props.page}>
                      <button
                        onClick={props.onClick as React.MouseEventHandler}
                        disabled={props.disabled}
                        className={[
                          "px-3 py-1 text-sm rounded-full transition-all duration-150",
                          props.selected
                            ? "bg-blue-600 text-white font-semibold shadow-sm"
                            : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400",
                        ].join(" ")}
                        aria-label={props["aria-label"]}
                        aria-current={props["aria-current"]}
                      >
                        {props.page}
                      </button>
                    </li>
                  );
                }
                return null;
              }}
            />
          </Row>
        </Section>
      </div>
    </main>
  );
}
