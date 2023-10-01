<template>
  <ContentLayout :style="defaultPageLayout().style">
      <Sidebar :selectedPage="pageName"></Sidebar>
      <ContentLayout :style="defaultMainContentLayout().style">
        <slot></slot>
      </ContentLayout>
  </ContentLayout> 
</template>

<script setup lang="ts">

import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import { AlignItems, Direction, JustifyContent } from '@/models/style/FlexModel'
import Sidebar from '@/components/common/Sidebar.vue'
import { Unit, SizeValue} from '@/models/style/SizingModel'
import { Color } from '@/models/style/ColorModel'
import { Display } from '@/models/style/LayoutModel'
import { PageName } from '@/models/page/PageModel'
import ContentLayout, { type IContentLayoutProps } from '../shared/ContentLayout.vue'

export interface IBasicPageContentProps {
  pageName: PageName,
}

defineProps<IBasicPageContentProps>()

</script>


<script lang="ts">

const defaultPageLayout = (): IContentLayoutProps => ({
  style: {
      background: {
          backgroundColor: Color.BLACK_SOLID
      },
      flex: {
          display: Display.FLEX,
          direction: Direction.ROW,
          justify: JustifyContent.FLEX_START,
          align: AlignItems.FLEX_START,
          gap: new SizeValue(10, Unit.PX)
      } as IFlexProperty,
      sizing: {
          height: new SizeValue(100, Unit.VH),
          width: new SizeValue(100, Unit.PRC),
          paddingLeft: new SizeValue(10, Unit.PX),
          paddingTop: new SizeValue(10, Unit.PX),
          paddingBottom: new SizeValue(10, Unit.PX),
          paddingRight: new SizeValue(10, Unit.PX),
          margin: new SizeValue(0, Unit.PX),
      }
  }
})

const defaultMainContentLayout = (): IContentLayoutProps => ({
  style: {
      background: {
          backgroundColor: Color.BLACK
      },
      flex: {
          justify: JustifyContent.FLEX_START,
          align: AlignItems.CENTER
      } as IFlexProperty,
      sizing: {
          height: new SizeValue(100, Unit.PRC),
          width: new SizeValue(100, Unit.PRC),
          padding: new SizeValue(10, Unit.PX),
          margin: new SizeValue(0, Unit.PX),
      },
      scroll: {
          overflowY: 'scroll'
      },
      border: {
          borderRadius: new SizeValue(10, Unit.PX)
      }
  }
})

</script>