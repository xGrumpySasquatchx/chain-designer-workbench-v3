import { classifyFormat, hostFit, polypeptides } from '../model/inference';
import type { Chain, Format, Vector } from '../model/types';

export function PanelInference({
  format,
  chains,
  moleculeCount,
}: {
  format: Format;
  chains: Chain[];
  /** Kept so RequestBench can pass inventory plasmids without a use-case ranking step. */
  vectors: Vector[];
  moleculeCount: number;
}) {
  const mine = chains.filter((chain) => format.chains.includes(chain.id));
  const chainsInMolecule = polypeptides(format, mine);
  const formatClass = classifyFormat(format, mine);
  const hosts = hostFit(formatClass.id);
  const instances = moleculeCount * chainsInMolecule.length;

  return (
    <section className="infer" aria-label="Panel inference">
      <h3>Panel inference</h3>
      <p className="sm">
        The registered panel fixes what must be built. Host fit follows from the format class.
      </p>
      <dl className="infer-dl">
        <div>
          <dt>Format</dt>
          <dd>
            {formatClass.id} {formatClass.label}
          </dd>
        </div>
        <div>
          <dt>Chains</dt>
          <dd>
            {chainsInMolecule.length} polypeptide{chainsInMolecule.length === 1 ? '' : 's'} per molecule
            {moleculeCount > 1
              ? `. This panel's ${moleculeCount} molecules are ${instances} chain instances, each well with its own Fv`
              : ''}
            . {chainsInMolecule.map((chain) => chain.name).join('; ')}.
          </dd>
        </div>
        <div>
          <dt>Stoichiometry</dt>
          <dd>{format.ratio || 'Not set'}</dd>
        </div>
      </dl>
      <ul className="infer-hosts">
        {hosts.map((host) => (
          <li key={host.id} className={`fit fit-${host.fit.toLowerCase()}`}>
            <span className="fit-name">{host.label}</span>
            <span className="fit-word">{host.fit}</span>
            <span className="sm">{host.reason}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
