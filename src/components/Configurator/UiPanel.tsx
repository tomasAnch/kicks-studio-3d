import { useConfiguratorStore } from "../../store/configurator";
import {
  BASE_PRICE,
  COLORS,
  FINISHES,
  PARTS,
  PRESETS,
  computePrice,
  formatPrice,
  getColorOption,
  getFinishOption,
} from "../../data/options";
import styles from "./UiPanel.module.css";

export function UiPanel() {
  const selectedPart = useConfiguratorStore((state) => state.selectedPart);
  const parts = useConfiguratorStore((state) => state.parts);
  const autoRotate = useConfiguratorStore((state) => state.autoRotate);
  const selectPart = useConfiguratorStore((state) => state.selectPart);
  const setColor = useConfiguratorStore((state) => state.setColor);
  const setFinish = useConfiguratorStore((state) => state.setFinish);
  const applyPreset = useConfiguratorStore((state) => state.applyPreset);
  const toggleAutoRotate = useConfiguratorStore((state) => state.toggleAutoRotate);

  const price = computePrice(parts);
  const extras = price - BASE_PRICE;
  const currentConfig = parts[selectedPart];
  const currentColor = getColorOption(currentConfig.color);
  const currentFinish = getFinishOption(currentConfig.finish);
  const partLabel = PARTS.find((part) => part.id === selectedPart)?.label ?? "";

  return (
    <section className={styles.panel} aria-label="Panel de personalización">
      <div className={styles.topRow}>
        <div className={styles.priceBlock}>
          <span className={styles.priceLabel}>Total</span>
          <strong className={styles.price} aria-live="polite">
            {formatPrice(price)}
          </strong>
          <span className={styles.priceDetail}>
            Base {formatPrice(BASE_PRICE)}
            {extras > 0 ? ` + extras ${formatPrice(extras)}` : " · sin extras"}
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={autoRotate}
          className={`${styles.switch} ${autoRotate ? styles.switchOn : ""}`}
          onClick={toggleAutoRotate}
        >
          <span className={styles.switchTrack} aria-hidden="true">
            <span className={styles.switchThumb} />
          </span>
          Rotación automática
        </button>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Combos</h2>
        <div className={styles.presets} role="group" aria-label="Combos predefinidos">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={styles.presetButton}
              onClick={() => applyPreset(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Parte</h2>
        <div className={styles.partTabs} role="group" aria-label="Elegí la parte a personalizar">
          {PARTS.map((part) => {
            const isActive = part.id === selectedPart;
            return (
              <button
                key={part.id}
                type="button"
                className={`${styles.partTab} ${isActive ? styles.partTabActive : ""}`}
                aria-pressed={isActive}
                onClick={() => selectPart(part.id)}
              >
                <span
                  className={styles.partDot}
                  style={{ backgroundColor: parts[part.id].color }}
                  aria-hidden="true"
                />
                {part.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Color · {partLabel}
          {currentColor ? (
            <span className={styles.selection}>
              {currentColor.name}
              {currentColor.priceDelta > 0
                ? ` (+${formatPrice(currentColor.priceDelta)})`
                : ""}
            </span>
          ) : null}
        </h2>
        <ul className={styles.swatches}>
          {COLORS.map((color) => {
            const isActive = color.hex === currentConfig.color;
            return (
              <li key={color.hex}>
                <button
                  type="button"
                  className={`${styles.swatch} ${isActive ? styles.swatchActive : ""}`}
                  style={{ backgroundColor: color.hex }}
                  aria-pressed={isActive}
                  aria-label={`${color.name}${
                    color.priceDelta > 0 ? `, suma ${formatPrice(color.priceDelta)}` : ""
                  }`}
                  title={color.name}
                  onClick={() => setColor(selectedPart, color.hex)}
                />
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Acabado · {partLabel}
          <span className={styles.selection}>
            {currentFinish.label}
            {currentFinish.priceDelta > 0
              ? ` (+${formatPrice(currentFinish.priceDelta)})`
              : ""}
          </span>
        </h2>
        <div className={styles.finishes} role="group" aria-label="Acabado del material">
          {FINISHES.map((finish) => {
            const isActive = finish.id === currentConfig.finish;
            return (
              <button
                key={finish.id}
                type="button"
                className={`${styles.finishButton} ${isActive ? styles.finishActive : ""}`}
                aria-pressed={isActive}
                onClick={() => setFinish(selectedPart, finish.id)}
              >
                {finish.label}
                <span className={styles.finishPrice}>
                  {finish.priceDelta > 0 ? `+${formatPrice(finish.priceDelta)}` : "Gratis"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
