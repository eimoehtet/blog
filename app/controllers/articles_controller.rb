class ArticlesController < ApplicationController
  load_and_authorize_resource
  before_action :set_article, only: %i[ show update destroy ]

  # GET /articles
  def index
    @articles = Article.all
    render json: @articles
  end

  # GET /articles/1
  def show
  render json: @article
  end

  # POST /articles
  def create
    @article = Article.new(article_params.except(:category_ids))
    if @article.save
      ids = Array(article_params[:category_ids]).reject(&:blank?).map(&:to_i)
      @article.category_ids = ids if ids.present?
      @article.reload
      # Broadcast to Action Cable
      ActionCable.server.broadcast("notifications", { type: "article_created" })
      render json: @article, status: :created, location: @article
    else
      render json: @article.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /articles/1
  def update
    if @article.update(article_params.except(:category_ids))
      ids = Array(article_params[:category_ids]).reject(&:blank?).map(&:to_i)
      @article.category_ids = ids if ids.present?
      @article.reload
      render json: @article
    else
      render json: @article.errors, status: :unprocessable_content
    end
  end

  # DELETE /articles/1
  def destroy
    @article.destroy!
  end

  def get_articles_by_category
    category_id = params[:category_id]
    @articles = Article.joins(:categories).where(categories: { id: category_id })
    render json: @articles
  end

  def search
    query = params[:query]
    @articles = Article.where("title LIKE ? OR content LIKE ?", "%#{query}%", "%#{query}%")
    render json: @articles
  end

  def sort
    @articles = Article.order(created_at: :desc)
    render json: @articles
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_article
      @article = Article.find(params[:id])
    end

    # Only allow a list of trusted parameters through.
    def article_params
      params.permit(
        :title, :content, :user_id, category_ids: []
      )
    end
end
