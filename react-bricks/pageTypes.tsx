import { types } from 'react-bricks/rsc'
import { getPokemon } from './pokemon'

const pageTypes: types.IPageType[] = [
  {
    name: 'page',
    pluralName: 'pages',
    defaultLocked: false,
    defaultStatus: types.PageStatus.Published,
    getDefaultContent: () => [],
  },
  {
    name: 'template',
    pluralName: 'templates',
    defaultLocked: false,
    defaultStatus: types.PageStatus.Published,
    getDefaultContent: () => [],
    getExternalData: (page, args) => {
      if (!args) {
        return getPokemon('pikachu')
      }
      return getPokemon(args.name)
    },
    isEntity: true,
  },
  {
    name: 'blog',
    pluralName: 'Blog',
    defaultLocked: false,
    defaultStatus: types.PageStatus.Published,
    getDefaultContent: () => [],
    allowedBlockTypes: [
      'title',
      'paragraph',
      'big-image',
      'video',
      'code',
      'tweet',
      'tweet-light',
      'blog-title',
      'newsletter-subscribe',
    ],
    renderWrapper: ({ page, renderEnvironment, children}) => {
      if (renderEnvironment === 'Preview') {
        return (
          <div>{children}</div>
        )
      }
      return children
    }
  },
  {
    name: 'layout',
    pluralName: 'layout',
    defaultLocked: false,
    defaultStatus: types.PageStatus.Published,
    getDefaultContent: () => [],
    isEntity: true,
    allowedBlockTypes: ['header', 'footer'],
  },
  {
    name: 'product',
    pluralName: 'products',
    defaultStatus: types.PageStatus.Published,
    template: [
      {
        slotName: 'heading',
        label: 'Heading',
        min: 1,
        max: 1,
        allowedBlockTypes: ['hero-unit'],
        editable: true,
        getDefaultContent: () => [
          { brickName: 'hero-unit', storyName: 'gradient-hero-unit' },
        ],
      },
      {
        slotName: 'content',
        label: 'Content',
        min: 0,
        max: 4,
        allowedBlockTypes: [
          'text-image',
          'call-to-action',
          'customers',
          'paragraph',
        ],
        editable: true,
        getDefaultContent: () => ['text-image', 'customers'],
      },
      {
        slotName: 'footer',
        label: 'Footer',
        min: 1,
        max: 1,
        allowedBlockTypes: ['call-to-action'],
        editable: false,
        //getDefaultContent: () => ['hero-unit'],
      },
    ],
  },
  {
    name: 'place',
    pluralName: 'places',
    headlessView: true,
    customFields: [
      {
        name: 'name',
        type: types.SideEditPropType.Text,
        label: 'Place Name',
      },
      {
        name: 'description',
        type: types.SideEditPropType.Textarea,
        textareaOptions: {
          height: 100,
        },
        label: 'Description',
      },
      {
        name: 'image',
        type: types.SideEditPropType.Image,
        label: 'Image',
        imageOptions: {
          aspectRatio: 16 / 9,
        },
      },
      {
        name: 'beauty',
        type: types.SideEditPropType.Range,
        label: 'Beauty Level',
        rangeOptions: {
          min: 0,
          max: 20,
          step: 2,
        },
      },
      {
        name: 'type',
        type: types.SideEditPropType.Select,
        selectOptions: {
          display: types.OptionsDisplay.Radio,
          options: [
            { value: '1', label: 'Country' },
            { value: '2', label: 'Region' },
            { value: '3', label: 'City' },
            { value: '4', label: 'Monument' },
          ],
        },
        label: 'Type',
      },
    ],
  },
]

export default pageTypes
