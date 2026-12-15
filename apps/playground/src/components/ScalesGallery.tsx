import { useState } from 'react';
import { Play } from 'lucide-react';
import { useTheme } from 'foxtone-react';
import { variable, foxes } from '../system';
import { CopyButton } from './Shared';

export function Scale({ name, value, copy }: { name: string; value: string; copy: string }) {
  const [run, play] = useState(false);
  const { brand } = useTheme();
  const v = variable(name);
  const [kind, sub] = name.split('-');
  return (
    <div className="scale">
      <div>
        <code>{name}</code>
        <small>{value}</small>
      </div>
      {kind === 'space' && <div className="bar-sample" style={{ width: v }} />}
      {kind === 'font' && (
        <span
          className="sample-text"
          style={{
            fontSize: sub === 'size' ? v : undefined,
            fontFamily: sub === 'family' ? v : undefined,
            fontWeight: sub === 'weight' ? v : undefined,
            lineHeight: sub === 'line' ? v : undefined,
          }}
        >
          Aa {foxes[brand].name}
          {sub === 'line' && (
            <>
              <br />
              Foxtone
            </>
          )}
        </span>
      )}
      {(kind === 'radius' || kind === 'shadow') && (
        <span
          className={'sample ' + kind}
          style={kind === 'radius' ? { borderRadius: v } : { boxShadow: v }}
        />
      )}
      {kind === 'motion' && (
        <button className="play" onClick={() => play(!run)} aria-label={'播放 ' + name}>
          <Play size={15} />
          <span>
            <i
              style={{
                left: run ? 'calc(100% - 16px)' : 0,
                transitionTimingFunction: sub === 'easing' ? v : undefined,
                transitionDuration: sub === 'duration' ? v : '600ms',
              }}
            />
          </span>
        </button>
      )}
      <CopyButton value={copy} title={'复制 ' + name + ' · ' + copy} />
    </div>
  );
}
