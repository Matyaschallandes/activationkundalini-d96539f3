import { describe, expect, it } from "vitest";
import { sessionOffer } from "./sessionOffer";

describe("Offres thérapeutiques", () => {
  it("propose une découverte gratuite d'environ une demi-heure", () => {
    expect(sessionOffer.discovery.priceChf).toBe(0);
    expect(sessionOffer.discovery.durationMinutes).toBe(30);
  });
  it("inclut la lecture de colonne et une méditation de recouvrement d'âme", () => {
    expect(sessionOffer.discovery.includesSpinalReading).toBe(true);
    expect(sessionOffer.discovery.includesSoulRetrievalMeditation).toBe(true);
  });
  it("propose le soin complet de deux heures au prix libre sans montant imposé", () => {
    expect(sessionOffer.completeSession.durationMinutes).toBe(120);
    expect(sessionOffer.completeSession.pricing).toBe("prix-libre");
    expect(sessionOffer.completeSession.fixedPriceChf).toBeNull();
  });
});