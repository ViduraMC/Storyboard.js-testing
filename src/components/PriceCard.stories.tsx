import type { Meta, StoryObj } from '@storybook/react';
import { PriceCard } from './PriceCard';

const meta: Meta<typeof PriceCard> = {
  title: 'Components/PriceCard',
  component: PriceCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onSelect: { action: 'selected' },
  },
};

export default meta;
type Story = StoryObj<typeof PriceCard>;

export const Basic: Story = {
  args: {
    title: 'Starter',
    price: '$29',
    description: 'Perfect for individuals and small projects.',
    features: [
      'Up to 3 projects',
      'Basic analytics',
      '24/7 Support',
      'Community access',
    ],
    isPopular: false,
  },
};

export const Premium: Story = {
  args: {
    title: 'Pro',
    price: '$79',
    description: 'For growing teams that need more power.',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      'Custom domains',
      'Team collaboration',
      'Export data',
    ],
    isPopular: true,
  },
};

export const Enterprise: Story = {
  args: {
    title: 'Enterprise',
    price: '$199',
    description: 'Bespoke solutions for large organizations.',
    features: [
      'Everything in Pro',
      'Custom integrations',
      'Dedicated manager',
      'SLA guarantee',
      'SSO Authentication',
    ],
    isPopular: false,
  },
};
