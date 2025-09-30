import type { Schema, Struct } from '@strapi/strapi';

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedPlayer extends Struct.ComponentSchema {
  collectionName: 'components_shared_players';
  info: {
    displayName: 'Player';
    icon: 'allergies';
  };
  attributes: {
    golsTotal: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<0>;
    isReddish: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    otherName: Schema.Attribute.String;
    yellowCardTotal: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<0>;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Riched note';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface SharedTeam extends Struct.ComponentSchema {
  collectionName: 'components_shared_teams';
  info: {
    displayName: 'Team';
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.Required;
    mainPlayers: Schema.Attribute.Component<'shared.player', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    reservePlayers: Schema.Attribute.Component<'shared.player', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.media': SharedMedia;
      'shared.player': SharedPlayer;
      'shared.rich-text': SharedRichText;
      'shared.team': SharedTeam;
    }
  }
}
