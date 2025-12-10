import type { Schema, Struct } from '@strapi/strapi';

export interface AboutGiftsiteTeam extends Struct.ComponentSchema {
  collectionName: 'components_about_giftsite_teams';
  info: {
    displayName: 'giftsite-team';
  };
  attributes: {
    tagline: Schema.Attribute.Text;
    team: Schema.Attribute.Relation<
      'oneToMany',
      'api::team-member.team-member'
    >;
    title: Schema.Attribute.Text;
  };
}

export interface AboutOurTeam extends Struct.ComponentSchema {
  collectionName: 'components_about_our_teams';
  info: {
    displayName: 'Intro List';
  };
  attributes: {
    label: Schema.Attribute.Text;
  };
}

export interface AboutSingleTeam extends Struct.ComponentSchema {
  collectionName: 'components_about_single_teams';
  info: {
    displayName: 'single-team';
  };
  attributes: {
    role: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface AifOfferingCharacteristicLineItem
  extends Struct.ComponentSchema {
  collectionName: 'components_aif_offering_characteristic_line_items';
  info: {
    displayName: 'CharacteristicLineItem';
  };
  attributes: {
    value: Schema.Attribute.Text;
  };
}

export interface AifOfferingFeature extends Struct.ComponentSchema {
  collectionName: 'components_aif_offering_features';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subValue: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AifOfferingFundManager extends Struct.ComponentSchema {
  collectionName: 'components_aif_offering_fund_managers';
  info: {
    displayName: 'Fund Manager';
    icon: 'bold';
  };
  attributes: {
    name: Schema.Attribute.String;
    salutation: Schema.Attribute.Enumeration<['Mr.', 'Mrs.', 'Ms.']>;
  };
}

export interface AifOfferingKeyInformation extends Struct.ComponentSchema {
  collectionName: 'components_aif_offering_key_informations';
  info: {
    displayName: 'Key Information';
    icon: 'bold';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subValue: Schema.Attribute.String;
    title: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface CompanyEmailContact extends Struct.ComponentSchema {
  collectionName: 'components_company_email_contacts';
  info: {
    displayName: 'email';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.Email;
  };
}

export interface CompanyPhoneNumber extends Struct.ComponentSchema {
  collectionName: 'components_company_phone_numbers';
  info: {
    displayName: 'phoneNumber';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        'strapi-phone-validator-5': {
          international: true;
          region: 'IN';
          strict: true;
        };
      }>;
  };
}

export interface CompanySocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_company_social_links';
  info: {
    displayName: 'socialLinks';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface ComplainsComplainData extends Struct.ComponentSchema {
  collectionName: 'components_complains_complain_data';
  info: {
    displayName: 'complainData';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.Text;
    url: Schema.Attribute.String;
  };
}

export interface FooterLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_links';
  info: {
    displayName: 'links';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.Text;
  };
}

export interface FooterSection extends Struct.ComponentSchema {
  collectionName: 'components_footer_sections';
  info: {
    displayName: 'section';
  };
  attributes: {
    links: Schema.Attribute.Component<'footer.links', true>;
    title: Schema.Attribute.String;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    displayName: 'socialLink';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
    url: Schema.Attribute.Text;
  };
}

export interface GiftCityGiftCity extends Struct.ComponentSchema {
  collectionName: 'components_gift_city_gift_cities';
  info: {
    displayName: 'giftCity';
  };
  attributes: {
    title: Schema.Attribute.Text;
    value: Schema.Attribute.Component<'shared.details', true>;
  };
}

export interface SharedAddress extends Struct.ComponentSchema {
  collectionName: 'components_shared_addresses';
  info: {
    displayName: 'address';
  };
  attributes: {
    city: Schema.Attribute.String;
    country: Schema.Attribute.String;
    line1: Schema.Attribute.String;
    line2: Schema.Attribute.String;
    pincode: Schema.Attribute.String;
    state: Schema.Attribute.String;
  };
}

export interface SharedDetails extends Struct.ComponentSchema {
  collectionName: 'components_shared_details';
  info: {
    displayName: 'details';
  };
  attributes: {
    value: Schema.Attribute.Text;
  };
}

export interface SharedHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_heroes';
  info: {
    displayName: 'hero';
  };
  attributes: {
    btnText: Schema.Attribute.String;
    btnUrl: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    tagline: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_open_graphs';
  info: {
    displayName: 'openGraph';
    icon: 'project-diagram';
  };
  attributes: {
    ogDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogType: Schema.Attribute.String;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    openGraph: Schema.Attribute.Component<'shared.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedTagItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_tag_items';
  info: {
    displayName: 'tag-item';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

export interface TeamMemberTeamMemberAttachment extends Struct.ComponentSchema {
  collectionName: 'components_team_member_team_member_attachments';
  info: {
    displayName: 'teamMemberAttachment';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.giftsite-team': AboutGiftsiteTeam;
      'about.our-team': AboutOurTeam;
      'about.single-team': AboutSingleTeam;
      'aif-offering.characteristic-line-item': AifOfferingCharacteristicLineItem;
      'aif-offering.feature': AifOfferingFeature;
      'aif-offering.fund-manager': AifOfferingFundManager;
      'aif-offering.key-information': AifOfferingKeyInformation;
      'company.email-contact': CompanyEmailContact;
      'company.phone-number': CompanyPhoneNumber;
      'company.social-links': CompanySocialLinks;
      'complains.complain-data': ComplainsComplainData;
      'footer.links': FooterLinks;
      'footer.section': FooterSection;
      'footer.social-link': FooterSocialLink;
      'gift-city.gift-city': GiftCityGiftCity;
      'shared.address': SharedAddress;
      'shared.details': SharedDetails;
      'shared.hero': SharedHero;
      'shared.open-graph': SharedOpenGraph;
      'shared.seo': SharedSeo;
      'shared.tag-item': SharedTagItem;
      'team-member.team-member-attachment': TeamMemberTeamMemberAttachment;
    }
  }
}
