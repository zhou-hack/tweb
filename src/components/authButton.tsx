import {ComponentProps} from 'solid-js';
import Button from '@components/buttonTsx';
import {glassRef} from '@components/liquidGlass';

type AuthButtonProps = Pick<ComponentProps<typeof Button>,
  'children' | 'disabled' | 'text' | 'onClick' | 'class' | 'primaryFilled'
>;

export default function AuthButton(props: AuthButtonProps) {
  return (
    <Button
      {...props}
      ref={glassRef(props.primaryFilled ? 'tinted' : 'button')}
      class={props.primaryFilled ? props.class : 'btn-primary btn-secondary btn-primary-transparent'}
    />
  );
}
