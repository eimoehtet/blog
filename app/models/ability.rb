# frozen_string_literal: true

class Ability
  include CanCan::Ability

  def initialize(user)

    user ||= User.new # guest user (not logged in)

    if user.admin?
      can :manage, :all
    elsif user.persisted?
      can :manage, Article, user_id: user.id
      can :manage, Category
    else
      can :read, Article
      can :read, Category
    end

  end
end
