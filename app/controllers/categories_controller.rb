class CategoriesController < ApplicationController
  load_and_authorize_resource
  before_action :set_category, only: %i[ show update destroy ]

  # GET /categories
  def index
    @categories = Category.all

    render json: @categories
  end

  # GET /categories/1
  def show
    render json: @category
  end

  # POST /categories
  def create
    @category = Category.new(category_params)

    if @category.save
      render json: @category, status: :created, location: @category
    else
      render json: @category.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /categories/1
  def update
    if @category.update(category_params)
      render json: @category
    else
      render json: @category.errors, status: :unprocessable_content
    end
  end

  # DELETE /categories/1
  def destroy
    @category.destroy!
  end

  def search
    query = params[:query]
    @categories = Category.where("name LIKE ?", "%#{query}%")
    render json: @categories
  end

  def sort
    @categories = Category.order(:name)
    render json: @categories
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_category
      @category = Category.find(params[:id])
    end

    # Only allow a list of trusted parameters through.
    def category_params
      params.permit(:name)
    end
end
