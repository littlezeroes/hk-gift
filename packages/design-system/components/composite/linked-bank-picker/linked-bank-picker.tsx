"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "../../ui/products.css";
import { ItemListItem } from "../item-list/item-list";
import css from "../../ui/linked-bank-picker.module.css";

export interface LinkedBankOption {
  id: string;
  label: string;
  logo: ReactNode;
  popular?: boolean;
  disabled?: boolean;
}

/** Figma DaYKEo / 40021533:62868. Linking has a popular grid; transfer keeps its own list. */
export function LinkedBankPicker({
  search,
  options,
  searching,
  feedback,
  after,
  onPick,
}: {
  search: ReactNode;
  options: LinkedBankOption[];
  searching: boolean;
  feedback?: ReactNode;
  after?: ReactNode;
  onPick: (id: string) => void;
}) {
  const popular = options.filter((option) => option.popular);
  const others = searching
    ? options
    : options.filter((option) => !option.popular);
  return (
    <div
      data-slot="linked-bank-picker"
      className={css.root}
      data-linked-bank-picker
    >
      <div data-slot="linked-bank-picker-search" className={css.search}>
        {search}
      </div>
      {feedback ? (
        <div data-slot="linked-bank-picker-feedback" className={css.feedback}>
          {feedback}
        </div>
      ) : (
        <>
          {!searching && popular.length > 0 && (
            <section
              data-slot="linked-bank-picker-section"
              className={css.section}
              aria-label="Ngân hàng phổ biến"
            >
              <h2
                data-slot="linked-bank-picker-heading"
                className={css.heading}
              >
                Ngân hàng phổ biến
              </h2>
              <div data-slot="linked-bank-picker-grid" className={css.grid}>
                {popular.map((option) => (
                  <button
                    data-slot="linked-bank-picker-tile"
                    key={option.id}
                    type="button"
                    className={css.tile}
                    disabled={option.disabled}
                    onClick={() => onPick(option.id)}
                  >
                    <span
                      data-slot="linked-bank-picker-logo"
                      className={css.logo}
                    >
                      {option.logo}
                    </span>
                    <span
                      data-slot="linked-bank-picker-caption"
                      className={css.caption}
                    >
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
          {others.length > 0 && (
            <section
              data-slot="linked-bank-picker-section-2"
              className={css.section}
              aria-label={
                searching ? "Kết quả tìm ngân hàng" : "Các ngân hàng khác"
              }
            >
              {!searching && (
                <h2
                  data-slot="linked-bank-picker-heading-2"
                  className={css.heading}
                >
                  Các ngân hàng khác
                </h2>
              )}
              <div data-slot="linked-bank-picker-div">
                {others.map((option) => (
                  <div
                    data-slot="linked-bank-picker-disabled"
                    key={option.id}
                    className={option.disabled ? css.disabled : undefined}
                    aria-disabled={option.disabled || undefined}
                  >
                    <ItemListItem
                      className={css.row}
                      prefix={option.logo}
                      label={option.label}
                      onPress={
                        option.disabled ? undefined : () => onPick(option.id)
                      }
                      suffix={
                        option.disabled ? (
                          <span
                            data-slot="linked-bank-picker-maintenance"
                            className={css.maintenance}
                          >
                            Bảo trì
                          </span>
                        ) : undefined
                      }
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
          {!searching && after}
        </>
      )}
    </div>
  );
}
