import React from "react";

export default function CoursCard({ cours, onChoisir }) {
  return (
    <div>
      <h3>
        {cours.code}- {cours.intitule}
      </h3>
      <p>{cours.credits} crédits </p>
      <button onClick={() => onChoisir(cours)}>Details</button>
    </div>
  );
}
