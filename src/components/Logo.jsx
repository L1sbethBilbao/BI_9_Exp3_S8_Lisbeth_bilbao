import { assetUrl } from '../util/assetUrl.js'

function Logo({ className = 'h-12 w-auto' }) {
  return (
    <img
      src={assetUrl('logo-pulso-fit.svg')}
      alt="Pulso Fit"
      className={className}
    />
  )
}

export default Logo
