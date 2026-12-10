<template>
  <div class="app-container">
    <el-row :gutter="10">
      <!-- 左侧：字典类别 -->
      <el-col :xs="24" :lg="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>字典类别</span>
          </div>
          <el-form :model="categoryQueryParams" ref="categoryQueryForm" size="small" :inline="true" v-show="showCategorySearch" label-width="68px">
            <el-form-item label="类别名称" prop="dictLabel">
              <el-input
                v-model="categoryQueryParams.dictLabel"
                placeholder="请输入类别名称"
                clearable
                style="width: 150px"
                @keyup.enter.native="handleCategoryQuery"
              />
            </el-form-item>
            <el-form-item label="类别编码" prop="dictValue">
              <el-input
                v-model="categoryQueryParams.dictValue"
                placeholder="请输入类别编码"
                clearable
                style="width: 150px"
                @keyup.enter.native="handleCategoryQuery"
              />
            </el-form-item>
            <el-form-item label="状态" prop="status">
              <el-select
                v-model="categoryQueryParams.status"
                placeholder="数据状态"
                clearable
                style="width: 150px"
              >
                <el-option
                  v-for="dict in dict.type.sys_normal_disable"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="创建时间">
              <el-date-picker
                v-model="dateRange"
                style="width: 200px"
                value-format="yyyy-MM-dd"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleCategoryQuery">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetCategoryQuery">重置</el-button>
            </el-form-item>
          </el-form>

          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button
                type="primary"
                plain
                icon="el-icon-plus"
                size="mini"
                @click="handleAdd"
                v-hasPermi="['system:dict:add']"
              >新增
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="success"
                plain
                icon="el-icon-edit"
                size="mini"
                :disabled="single"
                @click="handleUpdate"
                v-hasPermi="['system:dict:edit']"
              >修改
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="danger"
                plain
                icon="el-icon-delete"
                size="mini"
                :disabled="multiple"
                @click="handleDelete"
                v-hasPermi="['system:dict:remove']"
              >删除
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="warning"
                plain
                icon="el-icon-download"
                size="mini"
                @click="handleExport"
                v-hasPermi="['system:dict:export']"
              >导出
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="danger"
                plain
                icon="el-icon-refresh"
                size="mini"
                @click="handleRefreshCache"
                v-hasPermi="['system:dict:remove']"
              >刷新缓存
              </el-button>
            </el-col>
            <right-toolbar :showSearch.sync="showCategorySearch" @queryTable="getCategoryList"></right-toolbar>
          </el-row>

          <el-table v-loading="categoryLoading" :data="categoryList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="类别名称" align="center" prop="dictLabel" :show-overflow-tooltip="true" />
            <el-table-column label="类别编码" align="center" :show-overflow-tooltip="true">
              <template slot-scope="scope">
                <a class="link-type" style="cursor:pointer" @click="handleViewData(scope.row)">{{ scope.row.dictValue }}</a>
              </template>
            </el-table-column>
            <el-table-column label="状态" align="center" prop="status">
              <template slot-scope="scope">
                <dict-tag :options="dict.type.sys_normal_disable" :value="scope.row.status" />
              </template>
            </el-table-column>
            <el-table-column label="备注" align="center" prop="remark" :show-overflow-tooltip="true" />
            <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.createdTime) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-edit"
                  @click="handleUpdate(scope.row)"
                  v-hasPermi="['system:dict:edit']"
                >修改
                </el-button>
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-s-operation"
                  @click="handleDataList(scope.row)"
                  v-hasPermi="['system:dict:edit']"
                >列表
                </el-button>
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-delete"
                  @click="handleDelete(scope.row)"
                  v-hasPermi="['system:dict:remove']"
                >删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <pagination
            v-show="categoryTotal>0"
            :total="categoryTotal"
            :page.sync="categoryQueryParams.pageNum"
            :limit.sync="categoryQueryParams.pageSize"
            @pagination="getCategoryList"
          />
        </el-card>
      </el-col>

      <!-- 右侧：字典数据 -->
      <el-col :xs="24" :lg="12">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>字典数据</span>
          </div>
          <el-form :model="dataQueryParams" ref="dataQueryForm" size="small" :inline="true" v-show="showDataSearch" label-width="68px">
            <el-form-item label="所属类别" prop="dictCategory">
              <el-input
                v-model="dataQueryParams.dictCategory"
                placeholder="请输入所属类别"
                clearable
                style="width: 150px"
                @keyup.enter.native="handleDataQuery"
              />
            </el-form-item>
            <el-form-item label="字典标签" prop="dictLabel">
              <el-input
                v-model="dataQueryParams.dictLabel"
                placeholder="请输入字典标签"
                clearable
                style="width: 150px"
                @keyup.enter.native="handleDataQuery"
              />
            </el-form-item>
            <el-form-item label="字典键值" prop="dictValue">
              <el-input
                v-model="dataQueryParams.dictValue"
                placeholder="请输入字典键值"
                clearable
                style="width: 150px"
                @keyup.enter.native="handleDataQuery"
              />
            </el-form-item>
            <el-form-item label="状态" prop="status">
              <el-select
                v-model="dataQueryParams.status"
                placeholder="数据状态"
                clearable
                style="width: 150px"
              >
                <el-option
                  v-for="dict in dict.type.sys_normal_disable"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleDataQuery">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetDataQuery">重置</el-button>
            </el-form-item>
          </el-form>

          <el-row :gutter="10" class="mb8">
            <right-toolbar :showSearch.sync="showDataSearch" @queryTable="getDataList"></right-toolbar>
          </el-row>

          <el-table v-loading="dataLoading" :data="dataList">
            <el-table-column label="所属类别" align="center" prop="dictCategory" :show-overflow-tooltip="true" />
            <el-table-column label="字典标签" align="center" prop="dictLabel" :show-overflow-tooltip="true" />
            <el-table-column label="字典键值" align="center" prop="dictValue" :show-overflow-tooltip="true" />
            <el-table-column label="状态" align="center" prop="status">
              <template slot-scope="scope">
                <dict-tag :options="dict.type.sys_normal_disable" :value="scope.row.status" />
              </template>
            </el-table-column>
            <el-table-column label="备注" align="center" prop="remark" :show-overflow-tooltip="true" />
            <el-table-column label="创建时间" align="center" prop="createdTime" width="180">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.createdTime) }}</span>
              </template>
            </el-table-column>
          </el-table>

          <pagination
            v-show="dataTotal>0"
            :total="dataTotal"
            :page.sync="dataQueryParams.pageNum"
            :limit.sync="dataQueryParams.pageSize"
            @pagination="getDataList"
          />
        </el-card>
      </el-col>
    </el-row>

    <!-- 添加或修改字典类别对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="字典名称" prop="dictName">
          <el-input v-model="form.dictName" placeholder="请输入字典名称" />
        </el-form-item>
        <el-form-item prop="dictCategory">
          <el-input v-model="form.dictCategory" placeholder="请输入字典类别" maxlength="100" />
          <span slot="label">
            <el-tooltip content="数据存储中的Key值，如：sys_user_sex" placement="top">
              <i class="el-icon-question"></i>
            </el-tooltip>
            字典类别
          </span>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio
              v-for="dict in dict.type.sys_normal_disable"
              :key="dict.value"
              :label="dict.value"
            >{{ dict.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <dict-data-drawer :visible.sync="drawerVisible" :row="drawerRow" />
  </div>
</template>

<script>
import DictDataDrawer from './detail'
import { createDict, deleteDict, getDict, pageDictCategory, pageDictData, refreshCache, updateDict } from "@/api/system/dict"

export default {
  name: "Dict",
  components: { DictDataDrawer },
  dicts: ['sys_normal_disable'],
  data() {
    return {
      // 左侧：字典类别
      categoryLoading: true,
      categoryTotal: 0,
      categoryList: [],
      showCategorySearch: true,
      categoryQueryParams: {
        pageNum: 1,
        pageSize: 10,
        dictLabel: undefined,
        dictValue: undefined,
        status: undefined
      },
      // 右侧：字典数据
      dataLoading: true,
      dataTotal: 0,
      dataList: [],
      showDataSearch: true,
      dataQueryParams: {
        pageNum: 1,
        pageSize: 10,
        dictCategory: undefined,
        dictLabel: undefined,
        dictValue: undefined,
        status: undefined
      },
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 字典数据抽屉状态
      drawerVisible: false,
      // 字典数据信息
      drawerRow: {},
      // 日期范围
      dateRange: [],
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        dictName: [
          { required: true, message: "字典名称不能为空", trigger: "blur" }
        ],
        dictCategory: [
          { required: true, message: "字典类别不能为空", trigger: "blur" }
        ]
      }
    }
  },
  created() {
    this.getCategoryList()
    this.getDataList()
  },
  methods: {
    /** 构造类别查询参数（日期范围显式传 startDate/endDate） */
    buildCategoryQuery() {
      const query = { ...this.categoryQueryParams }
      if (this.dateRange && this.dateRange.length === 2) {
        query.startDate = this.dateRange[0]
        query.endDate = this.dateRange[1]
      }
      return query
    },
    /** 查询字典类别列表 */
    getCategoryList() {
      this.categoryLoading = true
      pageDictCategory(this.buildCategoryQuery()).then(response => {
        this.categoryList = response.data || []
        this.categoryTotal = response.total
        this.categoryLoading = false
      })
    },
    /** 查询字典数据列表 */
    getDataList() {
      this.dataLoading = true
      pageDictData(this.dataQueryParams).then(response => {
        this.dataList = response.data || []
        this.dataTotal = response.total
        this.dataLoading = false
      })
    },
    /** 类别搜索按钮操作 */
    handleCategoryQuery() {
      this.categoryQueryParams.pageNum = 1
      this.getCategoryList()
    },
    /** 类别重置按钮操作 */
    resetCategoryQuery() {
      this.dateRange = []
      this.resetForm("categoryQueryForm")
      this.handleCategoryQuery()
    },
    /** 数据搜索按钮操作 */
    handleDataQuery() {
      this.dataQueryParams.pageNum = 1
      this.getDataList()
    },
    /** 数据重置按钮操作 */
    resetDataQuery() {
      this.resetForm("dataQueryForm")
      this.handleDataQuery()
    },
    // 取消按钮
    cancel() {
      this.open = false
      this.reset()
    },
    // 表单重置
    reset() {
      this.form = {
        id: undefined,
        parentId: 0,
        dictName: undefined,
        dictCategory: undefined,
        status: "0",
        remark: undefined
      }
      this.resetForm("form")
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset()
      this.open = true
      this.title = "添加字典类别"
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length != 1
      this.multiple = !selection.length
    },
    /** 字典数据抽屉显示信息 */
    handleViewData(row) {
      this.drawerRow = row
      this.drawerVisible = true
    },
    /** 字典数据列表页面 */
    handleDataList(row) {
      this.$tab.openPage("字典数据", '/system/dict-data/index/' + row.id)
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset()
      const dictId = row.id || this.ids
      getDict(dictId).then(response => {
        this.form = response.data
        this.open = true
        this.title = "修改字典类别"
      })
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != undefined) {
            updateDict(this.form).then(() => {
              this.$modal.msgSuccess("修改成功")
              this.open = false
              this.getCategoryList()
            })
          } else {
            createDict(this.form).then(() => {
              this.$modal.msgSuccess("新增成功")
              this.open = false
              this.getCategoryList()
            })
          }
        }
      })
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const dictIds = row.id || this.ids
      this.$modal.confirm('是否确认删除字典编号为"' + dictIds + '"的数据项？').then(function () {
        return deleteDict(dictIds)
      }).then(() => {
        this.getCategoryList()
        this.$modal.msgSuccess("删除成功")
      }).catch(() => {
      })
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/dict/export', this.buildCategoryQuery(), `dict_${new Date().getTime()}.xlsx`, {
        transformRequest: [(data) => JSON.stringify(data)],
        headers: { 'Content-Type': 'application/json' }
      })
    },
    /** 刷新缓存按钮操作 */
    handleRefreshCache() {
      refreshCache().then(() => {
        this.$modal.msgSuccess("刷新成功")
        this.$store.dispatch('dict/cleanDict')
      })
    }
  }
}
</script>
