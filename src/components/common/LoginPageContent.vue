<template>
    <ContentLayout :style="defaultPageLayout().style">
        <ContentLayout :style="defaultMainContentLayout().style"> 
            <slot></slot>
        </ContentLayout>
    </ContentLayout>
</template>

<script setup lang="ts">

// Vue dependencies
import {computed, onMounted} from 'vue'

// Custom dependencies
import type { IFlexProperty } from '@/interfaces/style/IFlexProperty';
import ContentLayout, { type IContentLayoutProps } from '@/components/shared/ContentLayout.vue';
import { Color } from '@/models/style/ColorModel';
import { Direction, JustifyContent, AlignItems, Wrap } from '@/models/style/FlexModel';
import { Display } from '@/models/style/LayoutModel';
import { SizeValue, Unit } from '@/models/style/SizingModel';
import { Overflow } from '@/models/style/ScrollModel';


</script>

<script lang="ts">

const defaultPageLayout = (): IContentLayoutProps => ({
  style: {
      background: {
          backgroundColor: Color.BLACK_SOLID
      },
      flex: {
          display: Display.FLEX,
          direction: Direction.COLUMN,
          justify: JustifyContent.FLEX_START,
          align: AlignItems.CENTER,
      } as IFlexProperty,
      sizing: {
          height: new SizeValue(100, Unit.VH),
          width: new SizeValue(100, Unit.PRC),
          paddingLeft: new SizeValue(10, Unit.PX),
          paddingTop: new SizeValue(25, Unit.PX),
          paddingBottom: new SizeValue(10, Unit.PX),
          paddingRight: new SizeValue(10, Unit.PX),   
          margin: new SizeValue(0, Unit.PX),
      },
      scroll: {
        overflowY: Overflow.AUTO,
        overflowX: Overflow.AUTO
      }
  }
})

const defaultMainContentLayout = (): IContentLayoutProps => ({
  style: {
      background: {
          backgroundColor: Color.BLACK_SOLID
      },
      flex: {
          display: Display.FLEX,
          direction: Direction.COLUMN,
          justify: JustifyContent.FLEX_START,
          align: AlignItems.CENTER,
          gap: new SizeValue(20, Unit.PX),
          wrap: Wrap.NOWRAP
      } as IFlexProperty,
      sizing: {
          height: new SizeValue(-1, Unit.PRC),
          width: new SizeValue(100, Unit.PRC),
          maxWidth: new SizeValue(800, Unit.PX),
          padding: new SizeValue(0, Unit.PX),    
          margin: new SizeValue(0, Unit.PX),
      }
  }
})

</script>


